# frozen_string_literal: true
require_relative "boot"
require "rails/all"

Bundler.require(*Rails.groups)

module CreativeCommerceApi
  class Application < Rails::Application
    config.load_defaults 7.1
    config.api_only = true

    config.middleware.use Rack::Attack
    config.middleware.insert_before 0, Rack::Cors do
      allow do
        origins "*"
        resource "*", headers: :any, methods: %i[get post delete options]
      end
    end
  end
end
