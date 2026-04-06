require_relative 'lib/redmine_mermaid/hooks'

Redmine::Plugin.register :redmine_mermaid do
  name 'Redmine Mermaid'
  author 'Redmine Mermaid Plugin'
  description 'Renders Mermaid diagrams in Markdown and Textile text fields'
  version '1.1.1'
  url 'https://github.com/enricohuang/redmine_mermaid'
end
