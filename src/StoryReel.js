import React from 'react'
import './StoryReel.css'
import Story from './Story.js'

function StoryReel() {
  return (
    <div className="storyReel">
        <Story
            image="https://techcrunch.com/wp-content/uploads/2017/04/tunnel-boring-company-borer.jpg"
            profileSrc="https://th.bing.com/th/id/R.7f74cdafb3416c87fcf605e66f4c12fd?rik=20zeF75LZuhQ7Q&riu=http%3a%2f%2fwww.thefamouspeople.com%2fprofiles%2fimages%2felon-musk-1.jpg&ehk=bGWEbcsdoxqEEwaNuveQSXmdQ1%2b%2bOFWRbnwdiGtgLoM%3d&risl=&pid=ImgRaw&r=0"
            title="Elon Musk"
        />
        <Story
            image="https://storage.googleapis.com/aitechnews-images/3_Zuckerberg_outlines_Meta%E2%80%99s_vision_for_AI_superinte.jpg"
            profileSrc="https://media.cnn.com/api/v1/images/stellar/prod/230711141746-01-mark-zuckerberg-life-in-pictures-lead-restricted.jpg?c=original"
            title="Mark Zuckerburg"
        />
        <Story
            image="https://facts.net/wp-content/uploads/2025/05/15-facts-about-big-beautiful-bill-1748187960.jpg"
            profileSrc="https://assets.editorial.aetnd.com/uploads/2016/11/donald-trump-gettyimages-687193180.jpg"
            title="Donald Trump"
        />
        <Story
            image="https://tse1.mm.bing.net/th/id/OIP.HWHubJ9tiTtCbLWi6iiaWAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            profileSrc="https://tse3.mm.bing.net/th/id/OIP.jf6tCbqu0mfpGmlm6FDlhQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
            title="Sundar Pichai"
        />
        <Story
            image="https://th.bing.com/th/id/R.7e514e6f637f18f31570b28356ca6d05?rik=13xM49MMLBy2Bg&pid=ImgRaw&r=0"
            profileSrc="https://es.gizmodo.com/app/uploads/2024/09/Bill-Gates.jpg"
            title="Bill Gates"
        />
    </div>
  )
}

export default StoryReel