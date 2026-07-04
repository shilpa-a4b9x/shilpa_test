function TaskItem({task, dispatch}) {
  return (
    <div style={{display: 'flex', margin: '10px 0'}}>
      <span
        style={{textDecoration: task.completed? 'line-through' : 'none', flex: 1, cursor: 'pointer'}}
        onClick={() => dispatch({type: 'TOGGLE', payload: task.id})}
      >
        {task.text}
      </span>
      <button onClick={() => dispatch({type: 'DELETE', payload: task.id})}>X</button>
    </div>
  )
}

export default TaskItem;