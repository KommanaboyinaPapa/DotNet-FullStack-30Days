using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
namespace EcommerceAPI.DTOs;
public class UserRequestDto
{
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
    public string PhoneNumber { get; set; } = string.Empty; 
    public string address{ get; set; }= string.Empty;
    [Required]  
    [DefaultValue(0.0)]
    public string role { get; set; }= string.Empty;
     public string profileurl { get; set; } = string.Empty;
}