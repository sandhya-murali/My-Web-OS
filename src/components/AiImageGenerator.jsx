/* global puter */
import { useRef, useState } from 'react'
import Draggable from 'react-draggable';
import { Button, Frame, TextInput, Window, WindowContent, WindowHeader } from 'react95';
import aigIcon from '../assets/ai_img_icon.png';
import closeicon from '../assets/close.png';
import styled from 'styled-components';
import catgif from '../assets/64x64 cat gif.gif';

const BoldButton = styled(Button)`
  font-weight: 700 !important;
`;


const AiImageGenerator = ({onClose}) => {
    const nodeRef = useRef(null)
    const [prompt, setPrompt] = useState('')
    const [defaultImg, setDefaultImg] = useState(true)
    const [isLoading, setisLoading] = useState(false)
    const [imageSrc, setImageSrc] = useState(null)
    
  
    const generateImg = async (prompt) => {
        if (!prompt) return;
        setImageSrc(false);
        setisLoading(true);
        setDefaultImg(false);
        try {
            const imageGenerated = await puter.ai.txt2img(prompt, false);
            setImageSrc(imageGenerated.src);
        } catch(err) {
            console.log("Error in generating image", err);
        } finally {
            setisLoading(false);
        }
    };
  

    const imageCard = (imageSrc) => (
        <div>
            <img src={imageSrc} alt='Generated' style={{maxWidth:'100%', height:'auto', position:'relative'}}></img>
            <a href={imageSrc} download='ai_image.png' style={{textDecoration:'none', position:'absolute', bottom:10, right:10, color:'black', background:'white', padding:'5px', borderRadius:'50%'}}>
                <i className="fa-solid fa-download"></i>
            </a>
        </div>
    )

    return (
        <Draggable bounds='parent' nodeRef={nodeRef} handle='.window-title'>
            <div ref={nodeRef} style={{ position: 'absolute', top:'10%',left:'20%' ,zIndex: 1000}}>
                <Window className='window' style={{width:450,position:'absolute'}}>
                    <WindowHeader className='window-title' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0 5px'}} >
                                <span style={{display:'flex', justifyContent:'space-between', alignItems:"center", gap:8}}>
                                    <img src={aigIcon} style={{width:'30px', height:'30px', padding:3}} ></img> 
                                    <span>AI Image Generator</span>
                                </span>
                                <BoldButton onClick={onClose} >
                                    <img src={closeicon} style={{width:16}} />
                                </BoldButton>
                    </WindowHeader>
                    <WindowContent style={{height:'auto', display:'flex', flexDirection:'column', gap:15}}>
                        <Frame variant='button' style={{position:'relative'}}>
                            <TextInput multiline fullWidth placeholder='What would you like to create?' style={{width:'100%', height:'auto'}} value={prompt} onChange={(e) => setPrompt(e.target.value)}></TextInput>
                            <Button style={{position:'absolute', right:0, bottom:0}} onClick={() => {generateImg(prompt)}}>Generate</Button>
                        </Frame>
                        <Frame variant='field' style={{height:'auto', display:'flex', justifyContent:'center', alignItems:'center'}}>
                            {isLoading &&
                                <div style={{padding:10, display:'flex', flexDirection:'column',alignItems:'center', justifyContent:'center', width:'100%'}}>
                                    <img src={catgif} style={{imageRendering:'pixelated',width:'100%'}}></img>
                                    <p>Generating...</p>
                                </div>
                            }
                            {defaultImg && <img src={catgif} style={{imageRendering:'pixelated',width:'100%'}}></img>}
                            {imageSrc && (imageCard(imageSrc))}
                            
                        </Frame>
                    </WindowContent>
                </Window>
            </div>
        </Draggable>
    )
}

export default AiImageGenerator;