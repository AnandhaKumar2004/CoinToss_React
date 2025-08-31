import {Component} from 'react'
import './index.css'

const tailImg = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'
const headImg = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'

class CoinToss extends Component {
  state = {
    taskResultImage: headImg,
    headsCount: 0,
    tailsCount: 0,
  }

  onToss = () => {
    const {headsCount, tailsCount} = this.state
    const toss = Math.floor(Math.random() * 2)
    let tossImage = ''
    let latestHeadCount = headsCount
    let latestTailCount = tailsCount

    if (toss === 0) {
      tossImage = headImg
      latestHeadCount += 1
    } else {
      tossImage = tailImg
      latestTailCount += 1
    }

    this.setState({
      taskResultImage: tossImage,
      tailsCount: latestTailCount,
      headsCount: latestHeadCount,
    })
  }

  render() {
    const {taskResultImage, headsCount, tailsCount} = this.state

    return (
      <div className="bg-container">
        <div className="container">
          <h1 className="head">Coin Toss Game</h1>
          <p>Heads (or) Tails</p>
          <img src={taskResultImage} className="imge-item" alt="toss result" />
          <button onClick={this.onToss} className="toss-btn" type="button">
            Toss Coin
          </button>
          <div className="desc-container">
            <p className="item">Total: {headsCount + tailsCount}</p>
            <p className="item">Heads: {headsCount}</p>
            <p className="item">Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
