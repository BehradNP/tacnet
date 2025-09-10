using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TacnetBack.Domain
{
    public class User
    {
        public int Id { get; set; }   // کلید اصلی
        public string Name { get; set; }
        public string Email { get; set; }
        public int Age { get; set; }
    }
}

