
using Microsoft.AspNetCore.Mvc;
using CatalogAPI.Entites;
using CatalogAPI.Services;

namespace CatalogAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _service;

    // Constructor Dependency Injection
    public ProductsController(IProductService service)
    {
        _service = service;
    }

    // GET ALL
    [HttpGet]
    public ActionResult<List<Product>> GetAll()
    {
        return Ok(_service.GetAllProducts());
    }

    // GET BY ID
    [HttpGet("{id}")]
    public ActionResult<Product> GetById(int id)
    {
        Product product = _service.GetProductById(id);

        if (product == null)
        {
            return NotFound("Product not found");
        }

        return Ok(product);
    }

    // POST
    [HttpPost]
    public ActionResult<Product> Add(Product product)
    {
        bool result = _service.Intsert(product);

        if (!result)
        {
            return Conflict("Product ID already exists");
        }

        return CreatedAtAction(
            nameof(GetById),
            new { id = product.Id },
            product
        );
    }

    // PUT
    [HttpPut("{id}")]
    public IActionResult Update(int id, Product product)
    {
        if (id != product.Id)
        {
            return BadRequest("Product ID mismatch");
        }

        bool result = _service.Update(product);

        if (!result)
        {
            return NotFound("Product not found");
        }

        return Ok("Product updated successfully");
    }

    // DELETE
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        bool result = _service.Delete(id);

        if (!result)
        {
            return NotFound("Product not found");
        }

        return Ok("Product deleted successfully");
    }
}
