import { useState, useEffect } from 'react'

function getStorageValue (key, defaultValue) {
	if (typeof window !== 'undefined') {
		const savedItem = localStorage.getItem(key)
		let parsedItem
		try {
			parsedItem = JSON.parse(savedItem)
		} catch (e) {
			parsedItem = JSON.parse(JSON.stringify(savedItem))
		}
		return typeof parsedItem === 'boolean' ? parsedItem : parsedItem || defaultValue
	}
}

export function useLocalStorage (key, defaultValue) {
	const [value, setValue] = useState(() => {
		return getStorageValue(key, defaultValue)
	})

	useEffect(() => {
		let valueToSave
		if (typeof value === 'string') {
			valueToSave = value
		} else {
			valueToSave = JSON.stringify(value)
		}
		localStorage.setItem(key, valueToSave)
	}, [key, value])

	return [value, setValue]
}
