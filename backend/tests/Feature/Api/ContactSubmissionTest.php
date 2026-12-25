<?php

namespace Tests\Feature\Api;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactSubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_valid_contact_submission_is_stored_in_mysql(): void
    {
        $payload = [
            'name' => 'Jane Recruiter',
            'email' => 'Jane@Example.com',
            'subject' => 'Senior Laravel Backend Role',
            'message' => 'Hello, we would love to discuss a PHP/Laravel backend engineering role with you.',
            'website' => '',
            'form_started_at' => (int) round(microtime(true) * 1000) - 5000,
        ];

        $this->postJson('/api/v1/contact', $payload)
            ->assertCreated()
            ->assertJsonPath('data.status', ContactMessage::STATUS_UNREAD);

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Jane Recruiter',
            'email' => 'jane@example.com',
            'subject' => 'Senior Laravel Backend Role',
            'status' => ContactMessage::STATUS_UNREAD,
        ]);
    }

    public function test_invalid_contact_payload_returns_422(): void
    {
        $this->postJson('/api/v1/contact', [
            'name' => 'A',
            'email' => 'not-an-email',
            'subject' => 'Hi',
            'message' => 'short',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'subject', 'message']);
    }

    public function test_honeypot_spam_submission_is_rejected(): void
    {
        $this->postJson('/api/v1/contact', [
            'name' => 'Spam Bot',
            'email' => 'bot@spam.test',
            'subject' => 'Buy cheap backlinks',
            'message' => 'Automated spam message attempting to bypass form.',
            'website' => 'https://spam.example',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['website']);

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_instant_bot_timing_submission_is_rejected(): void
    {
        $this->postJson('/api/v1/contact', [
            'name' => 'Fast Bot',
            'email' => 'fast@spam.test',
            'subject' => 'Instant submission',
            'message' => 'Submitted faster than any human can type this form.',
            'form_started_at' => (int) round(microtime(true) * 1000) - 100,
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['message']);
    }

    public function test_contact_endpoint_is_rate_limited(): void
    {
        for ($i = 1; $i <= 5; $i++) {
            $this->postJson('/api/v1/contact', [
                'name' => "Sender {$i}",
                'email' => "sender{$i}@example.com",
                'subject' => "Inquiry {$i}",
                'message' => 'Valid message payload for rate limit verification test.',
            ])->assertCreated();
        }

        $this->postJson('/api/v1/contact', [
            'name' => 'Sender 6',
            'email' => 'sender6@example.com',
            'subject' => 'Inquiry 6',
            'message' => 'This 6th request within one minute must be throttled.',
        ])->assertTooManyRequests();
    }
}
