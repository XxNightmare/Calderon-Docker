@include('emails.partials.header', ['titulo' => 'Recuperación de contraseña'])

<p>Hola <strong>{{ $nombre }}</strong>,</p>
<p>Recibimos una solicitud para restablecer la contraseña de tu cuenta en <strong>Calderon Autopartes</strong>.</p>
<p>Haz clic en el botón para crear una nueva contraseña:</p>

<a href="{{ $urlReset }}" class="btn">Restablecer contraseña</a>

<p>Este enlace es válido por <strong>2 horas</strong>. Si no solicitaste este cambio, ignora este correo.</p>

    </div>
    <div class="footer">
        &copy; {{ date('Y') }} Calderon Autopartes &mdash; paginaweb@calderon.com.mx
    </div>
</div>
</body>
</html>
