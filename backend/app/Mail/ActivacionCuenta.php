<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ActivacionCuenta extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly string $usuario,
        public readonly string $urlActivacion
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'Activa tu cuenta — Calderon Autopartes');
    }

    public function content(): Content
    {
        return new Content(view: 'emails.activacion-cuenta');
    }
}
