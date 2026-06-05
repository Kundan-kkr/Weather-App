import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({info}) {

    const INIT_URL="https://images.unsplash.com/photo-1722858343990-1604f540c15d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

    const COLD_URL="https://images.unsplash.com/photo-1674596774234-cc2e0444fb7c?q=80&w=1939&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL="https://images.unsplash.com/photo-1642313989442-203f7a23822a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL="https://plus.unsplash.com/premium_photo-1670002344425-f274ee445f76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


    return(
        <div className="InfoBox">
            <div className="cardContainer" >
                <Card sx={{ maxWidth: 345 }} >  
                    <CardMedia
                      sx={{ height: 140 }}
                      image={info.humidity > 80 
                        ? RAIN_URL 
                        : (info.temp > 15) 
                        ? HOT_URL 
                        : COLD_URL}
                      title="green iguana"
                    />
                    <CardContent>
                      <Typography gutterBottom variant="h5" component="div" 
                       sx={{ fontWeight: "bold", textAlign: "center" }}>
                        {info.city}  {
                          info.humidity > 80 
                        ? <ThunderstormIcon /> 
                        : (info.temp > 15) 
                        ?  <WbSunnyIcon />
                        :<AcUnitIcon /> }
                        
                      </Typography>
                      <Typography variant="body2"  color="text.secondary" component={"span"}  sx={{ fontWeight: "bold", textAlign: "center" }}>
                        <p>Temparature = {info.temp}&deg;C</p>
                        <p>Humidity = {info.humidity}%</p>
                        <p>Feels Like = {info.feelsLike}&deg;C</p>
                        <p>Condition = <i>{info.weather}</i></p>
                        <p>Min Temp = {info.tempMin}&deg;C | Max Temp = {info.tempMax}&deg;C</p>
                        <p>Visibility = {info.visibility/1000} km</p>
                        <p>Time Zone = UTC + {Math.floor(info.timezone / 3600)}:
                        {(info.timezone % 3600) / 60}
                        </p>
                        <p>Wind = {info.windSpeed} <i>m/s</i>, {info.windDirection}&deg;</p>
                        <p> It feels like <i style={{color:" #2c2c2c"}}>{info.feelsLike}&deg;C</i> with <i style={{color:" #2c2c2c"}}>{info.weather}</i> conditions.</p>
                      </Typography>
                    </CardContent>
                  </Card>
            </div>
        </div>
    );
}