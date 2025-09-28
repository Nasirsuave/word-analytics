
import React,{useState} from 'react'
import Textarea from './Textarea'
import Stats from './Stats'
import { FACEBOOK_MAX_CHARACTERS, INSTAGRAM_MAX_CHARACTERS } from '../lib/constants';

export default function Container() {
  const [text,setText] = useState("");

  const numberOfCharacters = text.length;
  const instagramCharactersLeft = INSTAGRAM_MAX_CHARACTERS - text.length;
  const facebookCharactersLeft = FACEBOOK_MAX_CHARACTERS- text.length;
  const numberOfWords = text.split(/\s/).filter((word => word !== "")).length;

  const stats = {
    numberOfCharacters,
    instagramCharactersLeft,
    facebookCharactersLeft,
    numberOfWords
  }


  return <main className='container'>
    <Textarea setText={setText} text={text} />
    <Stats stats={stats} />
  </main>
}
