using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace EcommerceAPI.Models
{
    public class Product
    {  
        [Key]

        public int Id { get; set; }
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;
        [Required]
        [MaxLength(250)]
        public string Description { get; set; } = string.Empty;
        [Required]
        [DefaultValue(0.0)]
        [Column(name:"cost",TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }
        [Required]  
        [DefaultValue(0.0)]
        public int stock { get; set; }
        [MaxLength(1000)]
        public string Category { get; set; } = string.Empty;
        [MaxLength(2048)]
        public string ImageUrl { get; set; } = string.Empty;
         public DateTime CreatedAt { get; set; } = DateTime.Now;   
        
    }
}