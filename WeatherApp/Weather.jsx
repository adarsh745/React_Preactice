import React, { useEffect, useState } from 'react'
import '../WeatherApp/weather.css'
import search1 from '../src/assets/search1.png'
import weather from '../src/assets/rain.png'
import hmdity from '../src/assets/humidity.png'
import wind from '../src/assets/wind2.png'
import clear_icon from '../src/assets/wind2.png'
import cloud_icon  from '../src/assets/wind2.png'


export default function Weather() {

     const [value, setValue]=useState("")
     const [data, setData]=useState(false)
    const allIcons=
    {
        "01d":clear_icon,
        "01n":clear_icon,
        "02d":cloud_icon,


    }
  
     const search =async()=>
     {
        try{
            const id="85cc8fe4856ff0f467f9414be6e5e819"

            const  city="London"

            const url=`https://api.openweathermap.org/data/2.5/weather?q=${value}&units=metric&appid=${id}`
            
            const respose = await fetch(url);

            const data =await respose.json();

            console.log("the data is ",data)

            const icons=allIcons[data.weather[0].icon] || clear_icon;
            console.log(data.name)


            setData({

                humidity:data.main.humidity,
                WindSpeed:data.wind.speed,
                temp: Math.floor(data.main.temp),
                loc:data.name ,
                icon:icons ,

                })
        } catch(err)
        {
            console.log(err)
        }

     }


    console.log("......",data.loc);

      useEffect(()=>
    {
         search()
    },[])


    const handleOnchange=(event)=>
    {
      setValue(event.target.value);
      console.log(value)
    }




  return (
    <div className='weather'>
        <div className='search-bar'>

            <input type='text' placeholder='search here'  id="city" onChange={handleOnchange}></input>
            <img src={search1} alt='icon' onClick={search}/>
            
        </div>

        <img className='weather-icon' src={weather} alt='icon' style={{height:220,padding:20,marginTop:20}}/>
        <p className='temp'>{data.temp}</p>
        <p style={{color:'white'}}>{data.loc}</p>

        <div className='weather_data'>
            <div className='col'>

            <img src= {hmdity} alt='' style={{height:100}}></img>

              <div>

                <p>91 %</p>
                <span>{data.humidity}</span>


             </div>
                                 
            </div>

            <div className='col'>

            <img src= {wind} alt='' style={{height:130}}></img>
              <div>

                <p>3.6 Km/h</p>
                <span>{data.WindSpeed}</span>

             </div>               
            </div>    
        </div>

      
    </div>
  )
}