Gem::Specification.new do |s|
  s.name        = "jvlang_relay"
  s.version     = "0.1.0"
  s.summary     = "Read-only Ruby checker for 775 LLM API relay uptime (jvlangai.com/alive)"
  s.description = "Verify live green uptime across 775 third-party OpenAI/Anthropic relays before configuring BYOK or production failover."
  s.authors     = ["Jvlang AI"]
  s.homepage    = "https://jvlangai.com/alive"
  s.license     = "MIT"
  s.files       = ["lib/jvlang_relay.rb", "README.md"]
  s.required_ruby_version = ">= 3.1.0"
end
