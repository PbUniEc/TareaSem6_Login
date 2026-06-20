using LoginApi.Models;
using LoginApi.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;

namespace LoginApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AuthService _service;

        public AuthController(AuthService service)
        {
            _service = service;
        }

        [HttpPost("login")]
        public IActionResult Login(LoginRequest request)
        {
            if (!_service.Login(request.Usuario, request.Password))
            {
                return Unauthorized(new
                {
                    mensaje = "Credenciales incorrectas"
                });
            }

            HttpContext.Session.SetString(
                "usuario",
                request.Usuario
            );

            return Ok(new
            {
                usuario = request.Usuario
            });
        }

        [HttpGet("validar")]
        public IActionResult Validar()
        {
            var usuario =
                HttpContext.Session.GetString("usuario");

            if (usuario == null)
            {
                return Unauthorized();
            }

            return Ok(new
            {
                usuario
            });
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();

            return Ok();
        }
    }
}