import styles from "./page.module.css";


export const metadata = {

  title:
  "Technology Blog Uganda | Web Design, SEO & Digital Solutions | Inter-Link Tech",

  description:
  "Read Inter-Link Tech articles about website design, software development, SEO, technology trends and digital transformation in Uganda and East Africa."

};



const articles = [

  {

    title:
    "How Much Does A Website Cost In Uganda?",

    category:
    "Website Design",

    excerpt:
    "A complete guide explaining website design costs, features and what businesses should consider before building a website."

  },


  {

    title:
    "Why Every Business In Uganda Needs A Professional Website",

    category:
    "Digital Growth",

    excerpt:
    "Discover how a professional website helps businesses build trust, attract customers and compete online."

  },


  {

    title:
    "SEO Strategies To Help Ugandan Businesses Rank On Google",

    category:
    "SEO",

    excerpt:
    "Learn practical SEO techniques that improve online visibility and help businesses reach more customers."

  },


  {

    title:
    "React And Next.js Development In Modern Businesses",

    category:
    "Technology",

    excerpt:
    "Understanding how modern web technologies create faster and more powerful digital experiences."

  }


];



export default function BlogPage(){


return (

<main className={styles.blog}>


<section className={styles.hero}>


<p className={styles.badge}>
Technology Insights
</p>


<h1>

Ideas,
Innovation
<br />

And Digital Growth

</h1>


<p>

Explore technology insights from Inter-Link Tech
covering website development, SEO, software and
digital transformation.

</p>


</section>




<section className={styles.posts}>


{

articles.map((article,index)=>(


<article
key={index}
className={styles.card}
>


<div className={styles.image}>

Article Image

</div>


<div className={styles.content}>


<span>
{article.category}
</span>


<h2>

{article.title}

</h2>


<p>

{article.excerpt}

</p>


<button>

Read More

</button>


</div>


</article>


))

}


</section>


</main>

);

}