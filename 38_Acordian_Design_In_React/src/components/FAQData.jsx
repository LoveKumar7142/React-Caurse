import PropTypes from 'prop-types'


const FAQData = ({qno,question,answer,isActive,onToggle}) => {

    return (
      <li>
        <div>
          <p className="question">{qno}. {question}</p>
          <button onClick={onToggle}>{isActive ? "Close" : "Show"}</button>
        </div>
        <p>{isActive && answer}</p>
    </li>
  )
}
FAQData.propTypes = {
    qno: PropTypes.number,
    question: PropTypes.string,
    answer: PropTypes.string,
    isActive: PropTypes.bool,
    onToggle: PropTypes.func
}

export default FAQData
