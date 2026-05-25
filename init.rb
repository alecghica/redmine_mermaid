require_relative 'lib/redmine_mermaid/hooks'

Redmine::Plugin.register :redmine_mermaid do
  name 'Redmine Mermaid'
  author 'Redmine Mermaid Plugin'
  description 'Renders Mermaid diagrams in Markdown and Textile text fields'
  version '1.1.2'
  url 'https://github.com/alecghica/redmine_mermaid'
end
