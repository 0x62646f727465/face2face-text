---
title: '{{ replace .File.ContentBaseName "-" " " | title }}'
date: {{ .Date }}
draft: true
build:
  publishResources: false
params:
  original: en
  author: ''
  year: ''
  titles:
    fr: ''
---
