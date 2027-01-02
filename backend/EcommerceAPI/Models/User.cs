using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
using EcommerceAPI.Models;

[Index(nameof(Email), IsUnique = true)]
public class User
{
    [Key]
    public int Id { get; set; }
    [Required]
    [MaxLength(150)]
    public string Name { get; set; } = string.Empty;
    [Required]
    [MaxLength(250)]
    public string Password { get; set; } = string.Empty;
    [Required]
    [MaxLength(250)]
    public string Email { get; set; } = string.Empty;
    [Required]
    [DefaultValue(0.0)]
    [Column(name:"cost",TypeName = "decimal(18,2)")]
    public string PhoneNumber { get; set; } = string.Empty; 
    public string address{ get; set; }= string.Empty;
    [Required]  
    [DefaultValue(0.0)]
    public string role { get; set; }= string.Empty;
     public string profileurl { get; set; } = string.Empty;
}   