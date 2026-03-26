 import {useState} from 'react'
 import { useForm } from 'react-hook-form'

 
 const Signup = () => {
    const {register, handleSubmit, formState:{errors} } = useForm()


    function onSubmit(data){
        alert(`submitted ${data.email} and ${data.password}`)
    }


   return (
     <div style={{maxWidth:400,margin:"2rem auto"}}>
       <h1>Sign up</h1>
       <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{marginBottom:"1rem"}}>
                <label>
                    Email
                    <input 
                    type='email' 
                    placeholder='you@example.com' 
                    {...register("email" ,{
                        required:"please enter your email"
                    })}  
                    />
                </label>
                {console.log(name)}
                 {errors.email && (<p style={{color:'crimson'}}>{errors.email.message}</p>)}
            </div>

             <div style={{marginBottom:"1rem"}}>
                <label>
                    Password
                    <input 
                    type='password' 
                    placeholder='passwordfirst' 
                    {...register("password" ,{
                        required:"you need to input your password", minLength:{
                            value:4,
                            message:"password must be at most 4 char"
                        },
                        maxLength:{value:12,
                            message:"password must be less than 12"
                        }
                    })}
                     />
                </label>
                {errors.password && (<p style={{color:'crimson'}}>{errors.password.message}</p>)}
            </div>
            <button type='submit'>Create account</button>
       </form>
     </div>
   )
 }
 
 export default Signup
 