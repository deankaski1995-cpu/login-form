import dayjs from 'dayjs'
import { useState } from 'react';
import { useEffect } from 'react';
export function Clock(){
  const [time, setTime] = useState(dayjs().format('HH:mm:ss'));
  useEffect(() => {
    setInterval(() => {
      setTime(dayjs().format('HH:mm:ss'));
      console.log('run code');
    }, 1000)
  }, []);

  return(
    <p>
      Current time: {time}
    </p>
  )
}