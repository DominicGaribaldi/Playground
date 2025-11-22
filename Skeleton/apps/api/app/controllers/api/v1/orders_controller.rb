# frozen_string_literal: true
module Api
  module V1
    class OrdersController < ApplicationController
      def create
        render json: order_payload, status: :created
      end

      private

      def order_payload
        {
          id: "order-1",
          userId: "user-1",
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
          ],
          currency: "USD",
          total: 29,
          createdAt: Time.now.iso8601
        }
      end
    end
  end
end
