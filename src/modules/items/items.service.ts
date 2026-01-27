import items from "./items.table";

export const fetchRecords = async () => {
    try {
        return await items.findAll()
    } catch (error) {
        throw new Error("Failed to fetch records");
    }
}

export const findId = async (name: string) => {
    try {
        return await items.findOne({ where: { name } })
    } catch (error) {
        throw new Error("Failed to fetch records");
    }
}

export const createRecord = async (name: string) => {
    try {
        return await items.create({ name: name })
    } catch (error) {
        throw new Error("Failed to fetch records");
    }
}

export const findIdById = async (id: number) => {
    try {
        return await items.findOne({ where: { id: id } })
    } catch (error) {
        throw new Error("Failed to fetch records");
    }
}

export const fidAllAvailable = async () => {
    try {
        return await items.findAll({ where: { isAvailable: true } })
    } catch (error) {
        throw new Error("Failed to fetch available");
    }
}

export const availabilityOfItem = async (id: number, updateAvailability: boolean) => {
    try {
        return await items.update(
            { isAvailable: updateAvailability },
            { where: { id } }
        )
    } catch (error) {
        throw new Error("Failed to fetch available");
    }
}

export const chkCRONController = async () => {
    try {
        const data = {
            name: 'New Item'
        }

        const d = await items.create(data)

        return console.log('data added successfully');

    } catch (error) {
        throw new Error('Failed to add new record through CRON job api')
    }
}