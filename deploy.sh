
#!/bin/bash
set -e

python3 -m venv .venv
source .venv/bin/activate

pip install --upgrade pip
pip install -r backend/requirements.txt

nohup python backend/main.py > server.log 2>&1 &
