using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
namespace EcommerceAPI.DTOs;


public class ProductRequestDto
{

        
        [Required]
        [MaxLength(150)]
        
        public string Name { get; set; } = string.Empty;
        [Required]
        [MaxLength(250)]
        public string Description { get; set; } = string.Empty;
        [Required]
        [DefaultValue(0.0)]
        public decimal Price { get; set; }
        [Required]  
        [DefaultValue(0.0)]
        public int stock { get; set; }
        [MaxLength(1000)]
        [Range(0,int.MaxValue,ErrorMessage ="Stock must be a positive number.")]
        public string Category { get; set; } = string.Empty;
        [MaxLength(2048)]
        public string ImageUrl { get; set; } = string.Empty;
        
    }
