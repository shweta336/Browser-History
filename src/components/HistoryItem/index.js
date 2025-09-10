import './index.css'

const HistoryItem = props => {
  const {itemDetails, onDeleteItem} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = itemDetails

  const onClickDelete = () => {
    onDeleteItem(id)
  }

  return (
    <li className="history-item">
      <p className="time">{timeAccessed}</p>
      <div className="item-details">
        <img src={logoUrl} alt="domain logo" className="domain-logo" />
        <div className="title-domain">
          <p className="title">{title}</p>
          <p className="domain">{domainUrl}</p>
        </div>
      </div>
      <button
        type="button"
        className="delete-button"
        onClick={onClickDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default HistoryItem
