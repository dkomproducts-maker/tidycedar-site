#!/bin/bash
# Publish the site to Azure Static Web Apps (app tidycedar-web, Free plan).
# Needs: az login as the Tidycedar Azure account, and Node (for npx).
# Usage: ./deploy.sh            publish to production (tidycedar.com)
#        ./deploy.sh preview    publish to a preview address only
set -euo pipefail
cd "$(dirname "$0")"

APP=tidycedar-web
GROUP=tidycedar-prod
ENVIRONMENT=${1:-production}

rm -rf dist && mkdir dist
cp index.html 404.html staticwebapp.config.json dist/
cp -R assets dist/assets
find dist -name .DS_Store -delete

TOKEN=$(az staticwebapp secrets list -n "$APP" -g "$GROUP" --query properties.apiKey -o tsv)
npx -y @azure/static-web-apps-cli@2 deploy ./dist --deployment-token "$TOKEN" --env "$ENVIRONMENT"
