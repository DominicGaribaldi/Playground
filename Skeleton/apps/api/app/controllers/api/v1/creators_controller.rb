# frozen_string_literal: true
module Api
  module V1
    class CreatorsController < ApplicationController
      def show
        creator = {
          id: "creator-1",
          name: "Aurora Studio",
          bio: "Ambient visuals and soundscapes",
          assets: assets_for_creator
        }
        render json: creator
      end

      private

      def assets_for_creator
        [
          {
            id: "asset-1",
            title: "Chromatic Dreams",
            description: "A pack of 10 abstract motion backgrounds.",
            price: 29,
            currency: "USD",
            mediaType: "video",
            previewUrl: "https://example.com/previews/chromatic-dreams.mp4",
            creator: { id: "creator-1", name: "Aurora Studio", bio: "Ambient visuals and soundscapes" },
            tags: [
              { id: "tag-visual", name: "Visual" },
              { id: "tag-abstract", name: "Abstract" }
            ],
            createdAt: Time.now.iso8601,
            updatedAt: Time.now.iso8601
          }
        ]
      end
    end
  end
end
