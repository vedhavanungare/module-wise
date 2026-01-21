import conditionLog from "./conditionLog.table";

export const fecthConditionrecords = async () => {
    try {
        return await conditionLog.findAll()
    } catch (error) {
        throw new Error("Failed to fetch record");
    }
}

export const findId = async (borrowRecordId: number) => {
    try {
        return await conditionLog.findOne({ where: { borrowRecordId: borrowRecordId } })
    } catch (error) {
        throw new Error("Failed to fetch record");
    }
}

export const createRecord = async (borrowRecordId: number) => {
    try {
        return await conditionLog.create(
            {
                borrowRecordId: borrowRecordId
            }
        )
    } catch (error) {
        throw new Error("Failed to fetch record");
    }
}

export const updatetampering = async (borrowRecordId: number, record: boolean) => {
    try {
        return await conditionLog.update(
            {
                borrowRecordId: borrowRecordId,
                isTampered: record
            },
            { where: { id: borrowRecordId } }
        )
    } catch (error) {
        throw new Error("Failed to fetch record");
    }
}