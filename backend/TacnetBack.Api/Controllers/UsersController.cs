using Microsoft.AspNetCore.Mvc;
using TacnetBack.Infrastructure;
using TacnetBack.Api.DTOs;
using TacnetBack.Domain.Entities;

namespace TacnetBack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetUsers()
        {
            var users = _context.Users
                .Select(u => new UserDto
                {
                    Id = u.Id,
                    Username = u.Username,
                    PhoneNumber = u.PhoneNumber
                })
                .ToList();

            return Ok(users);
        }

        [HttpPost]
        public IActionResult CreateUser(CreateUserDto dto)
        {
            var user = new User
            {
                Username = dto.Username,
                PhoneNumber = dto.PhoneNumber,
                PasswordHash = dto.Password // ساده، هش نشده
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new { message = "User created", user.Id });
        }

        [HttpPost]
        public async Task<IActionResult> AddUser([FromBody] User user)
        {
            if (string.IsNullOrEmpty(user.Username) || string.IsNullOrEmpty(user.PhoneNumber))
            {
                return BadRequest("نام کاربری و شماره تماس اجباری است");
            }

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(user);
        }

    }
}
