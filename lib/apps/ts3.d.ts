interface OnlineClient {
    nickName: string;
    lastconnected: string;
    connectTime: string;
}
declare class Ts3 {
    private connection?;
    private ready;
    private retryTimer?;
    private settings?;
    reload: () => void;
    private stop;
    private connect;
    private notify;
    getStatus(): Promise<{
        name: string;
        channels: {
            name: string;
            clients: OnlineClient[];
        }[];
        count: number;
    } | null>;
    getAllChannelList(markdown?: boolean): Promise<string | undefined>;
}
declare const teamspeak3: Ts3;
export declare const getAllUserList: () => Promise<{
    name: string;
    res: {
        [k: string]: OnlineClient[];
    };
    count: number;
} | null>;
export default teamspeak3;
