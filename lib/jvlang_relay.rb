# frozen_string_literal: true
require "json"
require "net/http"
require "uri"

module JvlangRelay
  ALIVE_URL = "https://jvlangai.com/assets/v2/data/alive.json"
  WEB_URL   = "https://jvlangai.com/alive?utm_source=rubygems_cli"

  def self.summary
    res = Net::HTTP.get(URI(ALIVE_URL))
    data = JSON.parse(res)
    {
      day: data["day"],
      online: (data["s"] || []).length,
      weekly_down: (data["r"] || []).length,
      runaway_alerts: (data["w"] || []).length,
      verify_url: WEB_URL
    }
  end
end
