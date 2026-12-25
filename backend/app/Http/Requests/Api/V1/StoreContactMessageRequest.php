<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => is_string($this->input('name')) ? trim(strip_tags($this->input('name'))) : $this->input('name'),
            'email' => is_string($this->input('email')) ? strtolower(trim($this->input('email'))) : $this->input('email'),
            'subject' => is_string($this->input('subject')) ? trim(strip_tags($this->input('subject'))) : $this->input('subject'),
            'message' => is_string($this->input('message')) ? trim(strip_tags($this->input('message'))) : $this->input('message'),
        ]);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:160'],
            'subject' => ['required', 'string', 'min:3', 'max:200'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
            // Honeypot field: bots fill hidden inputs, humans leave it blank
            'website' => ['nullable', 'string', 'max:0'],
            // Optional client timestamp (unix ms) for lightweight anti-bot timing validation
            'form_started_at' => ['nullable', 'integer'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'name.required' => 'Please enter your name.',
            'email.required' => 'Please enter a valid email address.',
            'email.email' => 'Please provide a valid email address.',
            'subject.required' => 'Please enter a subject for your inquiry.',
            'message.required' => 'Please write a message before sending.',
            'message.min' => 'Your message should be at least 10 characters long.',
            'website.max' => 'Unable to process submission.',
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $startedAt = $this->input('form_started_at');
            if ($startedAt !== null && is_numeric($startedAt)) {
                $elapsedMs = (int) round(microtime(true) * 1000) - (int) $startedAt;
                if ($elapsedMs >= 0 && $elapsedMs < 800) {
                    $validator->errors()->add('message', 'Please take a moment before submitting your message.');
                }
            }
        });
    }
}
