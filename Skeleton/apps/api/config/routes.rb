# frozen_string_literal: true
Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :assets, only: %i[index show]
      resources :creators, only: %i[show]
      resource :cart, only: [:show] do
        resources :items, only: [:create, :destroy], controller: "cart_items"
      end
      resources :orders, only: [:create]
    end
  end
end
