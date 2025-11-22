# frozen_string_literal: true
module Api
  module V1
    class CartItemsController < ApplicationController
      def create
        render json: cart_payload, status: :created
      end

      def destroy
        render json: cart_payload
      end

      private

      def cart_payload
        {
          id: "cart-1",
          userId: "user-1",
          currency: "USD",
          subtotal: 29,
          items: [
            {
              id: "cart-item-1",
              asset: {
                id: "asset-1",
                title: "Chromatic Dreams",
                price: 29,
                currency: "USD",
                mediaType: "video",
                previewUrl: "https://example.com/previews/chromatic-dreams.mp4"
              },
              quantity: 1
            }
          ]
        }
      end
    end
  end
end
