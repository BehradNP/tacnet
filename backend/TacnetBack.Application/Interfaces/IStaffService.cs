using TacnetBack.Domain.Entities;

namespace TacnetBack.Application.Interfaces
{
    public interface IStaffService
    {
        Task<IEnumerable<Staff>> GetAllAsync();
        Task<Staff?> GetByIdAsync(int id);
        Task<Staff> AddAsync(Staff staff);
        Task<Staff?> UpdateAsync(int id, Staff staff);
        Task<bool> DeleteAsync(int id);
    }
}
