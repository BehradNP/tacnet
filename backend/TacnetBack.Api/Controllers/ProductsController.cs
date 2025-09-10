using Microsoft.AspNetCore.Mvc;
using TacnetBack.Infrastructure;
using TacnetBack.Api.DTOs;
using TacnetBack.Domain.Entities;

namespace TacnetBack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetProducts()
        {
            var products = _context.Products
                .Select(p => new ProductDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Price = p.Price,
                    Category = p.Category
                })
                .ToList();

            return Ok(products);
        }

        [HttpPost]
        public IActionResult CreateProduct(CreateProductDto dto)
        {
            var product = new Product
            {
                Name = dto.Name,
                Price = dto.Price,
                Category = dto.Category
            };

            _context.Products.Add(product);
            _context.SaveChanges();

            return Ok(new { message = "Product created", product.Id });
        }
    }
}
