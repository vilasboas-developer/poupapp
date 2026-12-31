import { Button } from '../Button'
import { List } from '../List'
import { ListItem } from '../ListItem'

export const ActionList = ({ children, list, variant }) => {
  return (
    <div className="flex flex-col justify-between items-center w-full self-stretch">
      <List>
        {list.map((listItem, index) => (
          <ListItem key={index} item={listItem} type={variant} />
        ))}
      </List>
      <Button>{children}</Button>
    </div>
  )
}
