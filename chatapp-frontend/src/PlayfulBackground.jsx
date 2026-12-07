import body from './assets/charizard-body.png'
import wing from './assets/charizard-wing.png'
import squirtle from './assets/swimming-squirtle.png'

export default function PlayfulBackground() {
  return (
    <>
      <div className="cloud-lane" aria-hidden="true">
        <div className="sky-charizard">
          <div className="flight-heading">
            <div className="flight-body">
              <img src={body} alt="" />
              <img className="flight-wing" src={wing} alt="" />
            </div>
          </div>
        </div>
        <i className="cloud cloud-west" />
        <i className="cloud cloud-east" />
      </div>
      <div className="lake" aria-hidden="true">
        <div className="swimmer">
          <div className="waterline">
            <img src={squirtle} alt="" />
          </div>
        </div>
      </div>
    </>
  )
}
