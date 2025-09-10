using Microsoft.AspNetCore.Mvc;
using TacnetBack.Infrastructure;
using TacnetBack.Api.DTOs;
using TacnetBack.Domain.Entities;

namespace TacnetBack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StaffController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StaffController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetStaff()
        {
            var staff = _context.Staff
                .Select(s => new StaffDto
                {
                    Id = s.Id,
                    FirstName = s.FirstName,
                    LastName = s.LastName,
                    Age = s.Age,
                    Position = s.Position,
                    Salary = s.Salary
                })
                .ToList();

            return Ok(staff);
        }

        [HttpPost]
        public IActionResult CreateStaff(CreateStaffDto dto)
        {
            var staff = new Staff
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Age = dto.Age,
                Position = dto.Position,
                Salary = dto.Salary
            };

            _context.Staff.Add(staff);
            _context.SaveChanges();

            return Ok(new { message = "Staff created", staff.Id });
        }
    }
}
