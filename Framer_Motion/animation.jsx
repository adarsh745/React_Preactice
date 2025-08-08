import { delay } from "motion"
import * as motion from "motion/react-client"

export default function EnterAnimation() {

    const list=[
        
        ]

    function reload()
    {
        location.reload();
    }
    return (
        <motion.div>
             <motion.h2
                    initial={{opacity:0,scale:0}}
                    animate={{opacity:1,scale:1}}
                    transition={{delay:0.1, duration:1, type:'spring',stiffness:500}}
                    
             >

            Hi , I am fullstack developer
                        
            
          </motion.h2>
          <motion.h4
          initial={{y:-250}}
          animate={{y:-10}}
          transition={{delay:1.2,type:'keyframes',stiffness:500,duration:3}} style={{color:'blue', fontSize:20}}
          >Adarsh </motion.h4>
          <motion.button 
          initial={{x:'-100vw'}}
          animate={{x:0}}
          onClick={reload}

                  
           >Click Me!</motion.button>
          {list.map((item)=>
 
            <motion.li whileHover={{scale:1.5,color:'green'}}>{item}</motion.li>
        )}
 
        </motion.div>
        
        
    )
}



const ball = 
{
    width: 100,
    height: 100,
    backgroundColor: "#dd00ee",
    borderRadius: "50%",
}
