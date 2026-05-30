export const useApi = () => {
    const fetchHello = async () => {
      const data = await $fetch<{ message: string }>('/api/hello')
      return data
    }
  
    return { fetchHello }
  }