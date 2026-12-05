<?php
use Illuminate\Support\Facades\Http;
config(['services.core.key' => 'ci-fixture', 'services.translation.url' => 'https://translation.invalid/translate']);
Http::preventStrayRequests();
Http::fake([
    'api.core.ac.uk/*' => Http::response(['results' => [['id' => 9876, 'title' => 'Discovery']]]),
    'translation.invalid/*' => fn ($request) => Http::response([
        'article' => $request['article'], 'source_language' => 'fr', 'target_language' => 'ar',
        'terms' => [['word' => 'énergie', 'translation' => 'طاقة']],
    ]),
]);
