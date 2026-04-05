@include('emails.partials.header', ['titulo' => 'Activa tu cuenta'])

<p>Hola <strong>{{ $usuario }}</strong>,</p>
<p>Gracias por registrarte en <strong>Calderon Autopartes</strong>. Para activar tu cuenta haz clic en el siguiente botón:</p>

<a href="{{ $urlActivacion }}" class="btn">Activar mi cuenta</a>

<p>Este enlace es válido por <strong>24 horas</strong>. Si no solicitaste esta cuenta, ignora este correo.</p>

    </div>
    <div class="footer">
        &copy; {{ date('Y') }} Calderon Autopartes &mdash; paginaweb@calderon.com.mx
    </div>
</div>
</body>
</html>
