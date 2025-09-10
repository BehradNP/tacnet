using Microsoft.EntityFrameworkCore;
using TacnetBack.Application.Interfaces;
using TacnetBack.Domain.Entities;

namespace TacnetBack.Infrastructure.Services
{
    public class StaffService : IStaffService
    {
        private readonly AppDbContext _context;
        public StaffService(AppDbContext context) => _context = context;

        public async Task<IEnumerable<Staff>> GetAllAsync()
        {
            return await _context.Staff.ToListAsync();
        }

        public async Task<Staff?> GetByIdAsync(int id)
        {
            return await _context.Staff.FindAsync(id);
        }

        public async Task<Staff> AddAsync(Staff staff)
        {
            _context.Staff.Add(staff);
            await _context.SaveChangesAsync();
            return staff;
        }

        public async Task<Staff?> UpdateAsync(int id, Staff staff)
        {
            var existing = await _context.Staff.FindAsync(id);
            if (existing == null) return null;

            existing.FirstName = staff.FirstName;
            existing.LastName = staff.LastName;
            existing.Age = staff.Age;
            existing.Position = staff.Position;
            existing.Salary = staff.Salary;

            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var s = await _context.Staff.FindAsync(id);
            if (s == null) return false;
            _context.Staff.Remove(s);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
