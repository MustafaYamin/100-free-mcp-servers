name: "📝 Pull Request"
description: "Template for pull requests"
title: "<brief-description>"
labels: []
body:
  - type: textarea
    id: description
    attributes:
      label: "Description"
      description: "Describe your changes"
      placeholder: "This PR adds/fixes..."
    validations:
      required: true
  - type: textarea
    id: related-issue
    attributes:
      label: "Related Issue"
      description: "Link any related issues"
      placeholder: "Closes #123"
  - type: dropdown
    id: type
    attributes:
      label: "Type of Change"
      options:
        - Adding a new server
        - Fixing incorrect information
        - Adding documentation
        - Improving existing docs
        - Bug fix
        - Other (specify)
    validations:
      required: true
  - type: checkboxes
    id: checklist
    attributes:
      label: "Checklist"
      options:
        - label: "I have updated the README.md"
          required: false
        - label: "I have updated the registry.json"
          required: false
        - label: "I have added/updated server documentation"
          required: false
        - label: "I have verified all links are correct"
          required: true
        - label: "This server is free/open-source"
          required: false
