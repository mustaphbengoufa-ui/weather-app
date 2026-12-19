import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import BasicTextFields from './Componenets/TextFeild'
import Skeleton from '@mui/material/Skeleton';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import axios, { Axios } from 'axios'
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button'
import ParticleRays from './Componenets/ParticleRays';

  let lat,lon,temp
  let cancelAxios=null 

function App() {
  const [count, setCount] = useState(0)
  const [cityName,setcityName]=useState('')
  const [temp,setTemp]=useState()
  const[minMaxTemp,setminMaxTemp]=useState({})
  const [icon, setIcon] = useState("");
  const [loading,setLoading]=useState(true)
const now = new Date();
// ISO format (YYYY-MM-DD)
const isoDate = now.toISOString().split('T')[0];
const getWeatherByLocation = () => {
    if (!navigator.geolocation) {
      alert("المتصفح لا يدعم تحديد الموقع");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        // استدعاء axios هنا...
      },
      (err) => {
        alert(`خطأ (${err.code}): ${err.message}`);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };
useEffect(() => {
  const controller = new AbortController();

  if (!navigator.geolocation) {
    alert("hello")
    console.error("المتصفح لا يدعم تحديد الموقع الجغرافي");
    return () => controller.abort();
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (controller.signal.aborted)  {
       
        return};

      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const apiKey = "ee62b0fa3072239c0f12e50505ec7639";

      axios
        .get("https://api.openweathermap.org/data/2.5/weather", {
          params: {
            lat,
            lon,
            units: "metric",
            appid: apiKey,
          },
          signal: controller.signal,
        })
        .then((response) => {
          const data = response.data;
          setTemp(data.main.temp);
          setcityName(data.name);
          setminMaxTemp({
            min: data.main.temp_min,
            max: data.main.temp_max,
          });
          setIcon(data.weather[0].icon);
          console.log(data.name);
        })
        .catch((error) => {
          if (axios.isCancel(error) || error.name === "CanceledError") {
            console.log("تم إلغاء الطلب");
            return;
          }
          console.error(error);
        })
        .finally(() => {
          console.log("Request completed");
          setLoading(false)
        });
    },
    (error) => {
      console.error("خطأ في الموقع:", error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 0,
    }
  );

  return () => {
    console.log("canceling");
    controller.abort();
  };
}, []);


  return (
    <div style={{
      width:"100%",

}}>
{/* 
<div style={{ width: '100%', height: '100vh', position: 'absolute',  top:0,right:0}}>
   <ParticleRays
  color="#3b82f6"
    particleColor="#06b6d4"
    angle={0}
    spread={0.4}
    particleCount={18000}
    sparkle={1}
    rippleStrength={1}
    intro
    intensity={1.35}
    length={1.8}
    originX={0.5}
    rayCount={4}
    particleSize={0.85}
    speed={1.65}
    hoverRadius={0.16}
    rippleSpeed={1}
    introDuration={1.6}
    lightMode={false}
    style={{
      zIndex:"-1",
      width:"100%",
      height:"100vh"
    }}
/>
</div> */}

<div style={{ width: '100%', height: '100vh', position: 'absolute',  top:0,right:0}}>
    <ParticleRays
    color="#3b82f6"
    particleColor="#06b6d4"
    angle={54}
    spread={0.85}
    particleCount={5000}
    sparkle={1}
    rippleStrength={1}
    intro
    intensity={1}
    length={2}
    originX={0.08}
    rayCount={9}
    particleSize={1.35}
    speed={0.55}
    hoverRadius={0.16}
    rippleSpeed={1}
    introDuration={1.6}
    lightMode={false}
    style={{
      zIndex:"-1",
      width:"100%",
      height:"100vh"
    }}
/>
</div>
<div style={{
  alignSelf:"center",
  justifySelf:"center"
}}>
  <Button onClick={()=>{
getWeatherByLocation()  }}>
    click to get location 
  </Button>
{loading ? (
//   <div
//   style={{
// margin:"200px"
// }}>
//     <Skeleton variant="rectangular"sx={{
//       width: "350px",
//   height: "235px",
//   position: "relative",
//  background: "radial-gradient(178.94% 106.41% at 26.42% 106.41%, #FFF7B1 0%, rgba(255, 255, 255, 0) 71.88%) , #FFFFFF",
//   boxShadow:" 0px 155px 62px rgba(0, 0, 0, 0.01), 0px 87px 52px rgba(0, 0, 0, 0.05), 0px 39px 39px rgba(0, 0, 0, 0.09), 0px 10px 21px rgba(0, 0, 0, 0.1), 0px 0px 0px rgba(0, 0, 0, 0.1)",
//   borderRadius: "23px",
//   transition: "all 0.8s cubic-bezier(0.15, 0.83, 0.66, 1)",
//   cursor: "pointer"    }}/>
//   </div>
 <div style={{
margin:"200px"
}}>
<div className="card" style={{
  justifySelf:"center"
}}>
 

  <div className="card-header">
    <span style={{
      display:"flex",
      justifyContent:"space-between",
    }}><h1 style={{
      margin:"0",
      display:"flex",
      flexDirection:"column",
      gap:"20px",
      padding:"0"
    }}>
      <Skeleton variant='rectangular' width="200px" height="50px"/>
      <span style={{

    }}>      <Skeleton variant='rectangular' width="100px" height="20px"/>
</span></h1>, <br/>
     {/* <CloudIcon />  */}
      <Skeleton variant='rectangular' width="100px" height="100px"/>

    </span>
   
  </div>
<div style={{
  display:"flex",
  flexDirection:"column",
  gap:"10px",
  color:"#82807c"
}}>
  <h4 style={{
    display:"flex"
  }}>
    Max temp :  <Skeleton variant='rectangular' width="70px" height="20px"/>

  </h4>
  <h4 style={{
    display:"flex"
  }}>
    Min temp :<Skeleton variant='rectangular' width="70px" height="20px"/>

  </h4>
</div >
<div style={{
  display:"flex",
  justifyContent:"space-between",
  flexDirection:"row",
}}>
  <span className="temp">      <Skeleton variant='rectangular' width="50px" height="20px"/>
</span>
      <Skeleton variant='rectangular' width="50px" height="20px"/>

</div>
</div>

  </div>
) : (


  <div style={{
margin:"200px"
}}>
<div className="card" style={{
  justifySelf:"center"
}}>
 

  <div className="card-header">
    <span style={{
      display:"flex",
      justifyContent:"space-between",
    }}><h1 style={{
      margin:"0",
      display:"flex",
      flexDirection:"column",
      gap:"20px",
      padding:"0"
    }}>{cityName} <span style={{

    }}>{isoDate}</span></h1>, <br/>
     {/* <CloudIcon />  */}
    
    </span>
   
  </div>
<div style={{
  display:"flex",
  flexDirection:"column",
  gap:"10px",
  color:"#82807c"
}}>
  <h4>
    Max temp : {minMaxTemp.max}
  </h4>
  <h4>
    Min temp :  {minMaxTemp.min}
  </h4>
</div >
<div style={{
  display:"flex",
  justifyContent:"space-between",
  flexDirection:"row",
}}>
  <span className="temp">{temp}°</span>
<img
    src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
    alt="weather icon"
    style={{
      width:"100px",
      height:"100px",
    }}
  />
</div>
</div>

  </div>
)}</div>
  </div>)
}

export default App
