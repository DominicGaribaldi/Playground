# frozen_string_literal: true
module Api
  module V1
    class AssetsController < ApplicationController
      def index
        render json: {
          data: assets,
          pagination: { page: 1, perPage: assets.length, total: assets.length },
        }
      end

      def show
        asset = assets.find { |a| a[:id] == params[:id] }
        return render json: asset if asset

        head :not_found
      end

      private

      def assets
        @assets ||= [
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
          },
          {
            id: "asset-2",
            title: "Nocturne Keys",
            description: "Moody piano phrases for trailers and scores.",
            price: 19,
            currency: "USD",
            mediaType: "audio",
            previewUrl: "https://example.com/previews/nocturne-keys.mp3",
            creator: { id: "creator-1", name: "Aurora Studio", bio: "Ambient visuals and soundscapes" },
            tags: [
              { id: "tag-audio", name: "Audio" }
            ],
            createdAt: Time.now.iso8601,
            updatedAt: Time.now.iso8601
          }
        ]
      end
    end
  end
end
