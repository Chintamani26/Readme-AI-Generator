# Deploy Guide

This app exposes API under /api/* and uses PORT (defaults to 3100).

## Render (via GitHub)
1) Push this repo to GitHub (public or private).
2) In Render dashboard: New > Web Service.
3) Select the repo, set Runtime: Node, Build Command: npm install, Start Command: node demo.js.
4) Add Environment Variable: PORT=10000 (or leave unset; Render sets PORT automatically).

## Heroku (Buildpacks)


## Heroku (Container)


## Docker (local)

