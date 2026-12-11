<?php
declare(strict_types=1);
namespace Jvlang\RelayStatus;

final class RelayStatusClient {
    public const ALIVE_ENDPOINT = 'https://jvlangai.com/assets/v2/data/alive.json';
    public const LIVE_WEB_URL = 'https://jvlangai.com/alive?utm_source=packagist_php';

    public function fetchSummary(): array {
        $raw = @file_get_contents(self::ALIVE_ENDPOINT);
        if ($raw === false) {
            return ['ok' => false, 'verifyUrl' => self::LIVE_WEB_URL];
        }
        $data = json_decode($raw, true);
        return [
            'ok' => true,
            'day' => $data['day'] ?? '2026-12-11',
            'online' => count($data['s'] ?? []),
            'weeklyDown' => count($data['r'] ?? []),
            'runawayAlerts' => count($data['w'] ?? []),
            'verifyUrl' => self::LIVE_WEB_URL,
        ];
    }
}
