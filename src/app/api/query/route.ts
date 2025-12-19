import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  complexQueryDecompositionAndFusion,
} from '@/ai/flows/complex-query-decomposition-and-fusion';
import {
  generateInsightExplanation,
} from '@/ai/flows/generate-insight-explanations';

const querySchema = z.object({
  query: z.string(),
  propertyId: z.string().optional(),
});

async function ga4Agent(query: string, propertyId?: string) {
  if (!propertyId) {
    return { error: 'GA4 Property ID is required for this query.' };
  }

  if (query.includes('daily breakdown')) {
    return {
      chartType: 'bar',
      chartKeys: { x: 'date', y: ['pageViews', 'users', 'sessions']},
      data: Array.from({ length: 14 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (13 - i));
        return {
          date: date.toISOString().split('T')[0],
          pageViews: 1000 + Math.floor(Math.random() * 500) - i*20,
          users: 800 + Math.floor(Math.random() * 300) - i*15,
          sessions: 900 + Math.floor(Math.random() * 400) - i*18,
        };
      }),
    };
  }

  if (query.includes('top 5 traffic sources')) {
    return {
      data: [
        { source: 'google', users: 15203 },
        { source: 'direct', users: 8765 },
        { source: 'facebook', users: 4321 },
        { source: 'twitter', users: 2109 },
        { source: 'linkedin', users: 1504 },
      ],
    };
  }
  
  if (query.includes('average daily page views')) {
    return {
      data: [
        { period: 'Last 30 days', 'avg page views': 1250 },
        { period: 'Previous 30 days', 'avg page views': 1100 },
      ]
    }
  }

  if (query.includes('top 10 pages by page views')) {
     return {
        data: Array.from({length: 10}, (_, i) => ({
            path: `/page-${i+1}`,
            pageViews: 10000 - i * 500 - Math.floor(Math.random() * 500),
        }))
     }
  }

  if (query.includes('non-existent page')) {
    return { error: "The requested page '/non-existent-page' returned no data for the specified date range." }
  }

  return { data: [] };
}

async function seoAgent(query: string) {
  if (query.includes('not use HTTPS') && query.includes('title tags longer than 60')) {
    return {
      data: [
        { url: 'http://example.com/long-title-page-1', 'title': 'This is a very long title tag that is definitely over sixty characters long for testing purposes.' },
        { url: 'http://example.com/long-title-page-2', 'title': 'Another example of an SEO title tag that exceeds the recommended character limit.' },
      ],
    };
  }
  
  if (query.includes('Group all pages by indexability')) {
    return {
      data: [
        { status: 'Indexable', count: 1845 },
        { status: 'Non-Indexable: Canonicalized', count: 320 },
        { status: 'Non-Indexable: Noindex', count: 150 },
        { status: 'Non-Indexable: Blocked by robots.txt', count: 45 },
      ]
    }
  }

  if (query.includes('title tags')) {
    return {
      data: Array.from({ length: 10 }, (_, i) => ({
        path: `/page-${i + 1}`,
        title: `Title for Page ${i + 1}`,
      })),
    };
  }

  return { data: [] };
}


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, propertyId } = querySchema.parse(body);
    
    let agentResponse;
    let insightContext = `Query: ${query}\n`;

    const lowerCaseQuery = query.toLowerCase();
    const isSeoQuery = ['seo', 'https', 'title tag', 'indexability'].some(kw => lowerCaseQuery.includes(kw));
    const isGaQuery = ['page views', 'users', 'sessions', 'traffic', 'average daily'].some(kw => lowerCaseQuery.includes(kw));
    
    if (lowerCaseQuery.includes('top 10 pages by page views') && lowerCaseQuery.includes('title tags')) {
      const gaDataPromise = ga4Agent(query, propertyId);
      const seoDataPromise = seoAgent(query);
      
      const [gaData, seoData] = await Promise.all([gaDataPromise, seoDataPromise]);

      if ('error' in gaData) {
        agentResponse = gaData;
      } else if ('error' in seoData) {
        agentResponse = seoData;
      } else if ('data' in gaData && 'data' in seoData && Array.isArray(gaData.data) && Array.isArray(seoData.data)) {
        const fusedData = gaData.data.map(gaRow => {
          const seoRow = seoData.data.find(seo => seo.path === gaRow.path);
          return { ...gaRow, title: seoRow ? seoRow.title : 'N/A' };
        });
        agentResponse = { data: fusedData };
        insightContext += `Fused Data: ${JSON.stringify(fusedData)}\n`;
        try {
            await complexQueryDecompositionAndFusion({ query, propertyId });
        } catch(e) {
            // Silently fail for mock, as flow might not be fully configured
        }
      } else {
        agentResponse = { error: 'Failed to fuse data from agents.' };
      }
      
    } else if (isGaQuery) {
      agentResponse = await ga4Agent(query, propertyId);
      insightContext += `GA4 Data: ${JSON.stringify(agentResponse)}\n`;
    } else if (isSeoQuery) {
      agentResponse = await seoAgent(query);
      insightContext += `SEO Data: ${JSON.stringify(agentResponse)}\n`;
    } else {
      agentResponse = { error: "Could not determine the right agent for your query. Please be more specific about whether you're asking about SEO or website traffic metrics." };
    }

    if (agentResponse.error) {
      return NextResponse.json({ explanation: agentResponse.error, error: agentResponse.error });
    }

    const { explanation } = await generateInsightExplanation({
      insight: JSON.stringify(agentResponse),
      context: insightContext,
    });

    return NextResponse.json({ ...agentResponse, explanation });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
