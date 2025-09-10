using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TacnetBack.Domain.Entities
{
    public class Staff
    {
        public int Id { get; set; }

        public string FirstName { get; set; } = string.Empty;

        public string LastName { get; set; } = string.Empty;

        public int Age { get; set; }

        public string Position { get; set; } = string.Empty; // سمت شغلی

        public decimal Salary { get; set; } // حقوق ماهانه
    }
}

