# 🤖 Applications Module

[![App check](../../actions/workflows/check.yml/badge.svg)](../../actions/workflows/check.yml)

## Team Members

🦸 Yasmeen Garcia
🦹 Catalina Mejia Beas

🌐 App: <https://yasmeengarcia-source.github.io/app-template/>  

Actual Website link: <https://nature.datahub.berkeley.edu/user/yasmeengarcia/proxy/8000/>
(published from `web/` by GitHub Pages; the JupyterHub link `make serve` prints is a private
preview that stops when the server stops)


The conversation about AI is so divided no matter what setting you're in. People don't like AI due to the environmental costs while others say it's an amazing learning tool that helps. Someone mentioned they only use AI for learning and decided that if the future was going to be AI-dependent or see it as a more daily occurence, then they'd want to learn with it instead of being "left behind". I do think about how AI would play out in the workforce, some people saying they'd be jobless. However, I think people still value human interactions, and especiallly now more than ever when everything has shifted to AI.

AI use: The built-in AI in JupyterHub  helped implement the app and its tests; I gave it the Forestry Trail <http://gif.berkeley.edu/documents/UCB%20Forestry%20Tree%20Trail.pdf> and Trees <https://creeks.berkeley.edu/sites/default/files/publications/treesoftheberkeleycampus.pdf> as the main data. The source notes and locations were checked against the linked UC Berkeley tree-trail guide however it was missing a whole chunk of stops. I went to Google Maps, got the coordinates of trail stops by referencing the trail guide, and implimented the coordinates for each stop.


This project is an interactive guide to 25 trees from the UC Berkeley Forest Science Tree Trail PDF <http://gif.berkeley.edu/documents/UCB%20Forestry%20Tree%20Trail.pdf>. Search for a species, filter to stops with mapped locations, or select a stop to read its field note. Explore the campus on an interactive map. Inspired by New York City Tree Map, wanted to create an insightful way to show the variety of trees on the UC Berkeley campus.


To run the tests, install the packages in `requirements.txt` and a headless browser once:

```
pip install -r requirements.txt
playwright install --only-shell chromium
make test
```

## Links

[🌐 Course Website](https://espm-157.carlboettiger.info/)


