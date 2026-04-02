function Hero(){
  return(
    <div style={{
      textAlign:"center",
      padding:"60px",
      background:"#f4f6f9"
    }}>

      <h1>Exchange Your Skills</h1>

      <p>Learn something new from others for free</p>

      <button style={{
        margin:"10px",
        padding:"10px 20px",
        background:"#27ae60",
        color:"white",
        border:"none",
        borderRadius:"6px"
      }}>
        Add Skill
      </button>

      <button style={{
        margin:"10px",
        padding:"10px 20px",
        background:"#3498db",
        color:"white",
        border:"none",
        borderRadius:"6px"
      }}>
        View Skills
      </button>

    </div>
  )
}

export default Hero