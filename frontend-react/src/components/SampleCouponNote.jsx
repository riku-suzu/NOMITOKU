import Icon from './Icon'

// クーポンが見本だという断り。Google のデータのときに出す（クーポンは api/google_places.py で割り当てた仮のもの）
function SampleCouponNote() {
  return (
    <p className="sample-note">
      <Icon name="alert" size={16} />
      クーポンは見本です。お店では使えません。
    </p>
  )
}

export default SampleCouponNote
